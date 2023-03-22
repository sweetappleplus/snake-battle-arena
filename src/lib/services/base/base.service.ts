import { BadRequestException, NotFoundException } from '@nestjs/common';
import * as _ from 'lodash';
import { IPaginateOptions } from 'lib/interfaces/paginate.interface';
import { In, JoinOptions, Repository } from 'typeorm';
import { FindConditions } from 'typeorm/find-options/FindConditions';
import { FindManyOptions } from 'typeorm/find-options/FindManyOptions';
import { BaseEntity } from './base.entity';
import { IIdsFieldQuery } from 'lib/interfaces/ids-field.query.interface';
import { FindOneOptions } from 'typeorm/find-options/FindOneOptions';
import { IBaseServiceOptions } from './base.service.interface';
import { ClientProxy } from '@nestjs/microservices';

export abstract class BaseService<E, T extends BaseEntity & E> {
  protected readonly repository: Repository<T>;

  protected readonly client?: ClientProxy;

  protected constructor(private readonly relations: (keyof T)[] = []) {}

  async onApplicationBootstrap() {
    if (this.client) {
      await this.client.connect();
    }
  }

  async create(createData: Partial<T> & any) {
    const result = await this.repository.save(createData);

    return this.toPlain(result);
  }

  async exist(findData: Partial<T> & IIdsFieldQuery & any): Promise<boolean> {
    const query = await this.makeQuery(findData);
    return (await this.repository.count(query)) !== 0; //todo queryBuilder
  }

  async updateOne(
    findData: Partial<T> & IIdsFieldQuery & any,
    data: Partial<Omit<T, 'id'>> & any,
    options?: { [key: string]: boolean } & any,
  ) {
    const query = await this.makeQuery(findData);
    const fullQuery: FindOneOptions<T> = {
      where: query,
      loadRelationIds: {
        relations: options?.include
          ? _.difference(this.relations as string[], options?.include)
          : (this.relations as string[]),
      },
    };
    const join = this.makeJoin(options);
    if (join && !_.isEmpty(_.omit(join, 'alias'))) {
      fullQuery.join = join;
    }

    const existModel = await this.repository.findOne(fullQuery);
    if (!existModel) {
      throw new BadRequestException(`${this.repository.metadata.tableName} is not found.`);
    }

    const updated = await this.repository.save({ ...existModel, ...data });
    return this.toPlain(updated, options);
  }

  async findOne(findData: Partial<T> & IIdsFieldQuery & any, options?: IBaseServiceOptions & any) {
    const query = await this.makeQuery(findData);
    const fullQuery: FindOneOptions<T> = {
      where: query,
      loadRelationIds: {
        relations: options?.include
          ? _.difference(this.relations as string[], options?.include)
          : (this.relations as string[]),
      },
    };

    const join = this.makeJoin(options);
    if (join && !_.isEmpty(_.omit(join, 'alias'))) {
      fullQuery.join = join;
    }

    if (options?.order) {
      fullQuery.order = options.order;
    }

    const entity = await this.repository.findOne(fullQuery);
    return this.toPlain(entity, options);
  }

  async findOneOrException(findData: Partial<T> & IIdsFieldQuery & any, options?: { [key: string]: boolean } & any) {
    const model = await this.findOne(findData, options);

    if (!model || _.isEmpty(model)) {
      throw new NotFoundException(`${this.repository.metadata.tableName} not found.`);
    }

    return model;
  }

  async deleteOne(findData: Partial<T> & IIdsFieldQuery & any): Promise<void> {
    const query = await this.makeQuery(findData);
    const entity = await this.repository.findOne(query);
    if (entity) {
      await this.repository.delete(entity);
    }
  }

  async find(
    findData: Partial<T> & IIdsFieldQuery & any,
    options: IPaginateOptions & { [key: string]: boolean } & any = {},
  ) {
    const page = options.page ?? 1;
    const limit = options.limit ?? 10;

    const fullOptions: FindManyOptions<T> = {
      where: await this.makeQuery(findData),
      skip: limit * (page - 1),
      take: limit,
      loadRelationIds: {
        relations: options?.include
          ? _.difference(this.relations as string[], options?.include)
          : (this.relations as string[]),
      },
    };
    const join = this.makeJoin(options);
    if (join && !_.isEmpty(_.omit(join, 'alias'))) {
      fullOptions.join = join;
    }

    if (options.select) {
      if (_.isString(options.select)) {
        fullOptions.select = _.split(options.select, ' ') as (keyof T)[];
      } else {
        fullOptions.select = options.select;
      }
    }

    if (options.sort) {
      if (_.isObject(options.sort)) {
        fullOptions.order = options.sort;
      } else {
        const order: any = {};
        _.chain(options.sort)
          .split(' ')
          .each((field) => {
            const splitted = _.split(field, '-');
            if (splitted.length > 1) {
              order[splitted[1]] = -1;
            } else {
              order[splitted[0]] = 1;
            }
          })
          .value();
        fullOptions.order = order;
      }
    }

    const [docs, total] = await this.repository.findAndCount(fullOptions);
    const pages = _.round(total / limit);
    return { docs: await Promise.all(_.map(docs, (doc) => this.toPlain(doc, options))), total, limit, page, pages };
  }

  protected async toPlain(entity: T, options?: any): Promise<E> {
    options;
    return _.omitBy(entity, _.isNull) as E;
  }

  protected makeJoin(options?: { [key: string]: boolean }): JoinOptions | undefined {
    options;
    return;
  }

  protected async makeQuery({ _ids, ...findData }: Partial<T> & IIdsFieldQuery & any): Promise<FindConditions<T>> {
    const query: FindConditions<T> = findData;

    if (findData.ids) {
      query.id = In<string>(findData.ids) as any;
    }

    return query;
  }
}
