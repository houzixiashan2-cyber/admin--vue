import { request } from '@/utils/request.js'

/**
 * 网格策略 API JS
 */

export default {

  /**
   * 获取网格策略分页列表
   * @returns
   */
  getList (params = {}) {
    return request({
      url: 'strategy/gird/index',
      method: 'get',
      params
    })
  },

  /**
   * 添加网格策略
   * @returns
   */
  save (data = {}) {
    return request({
      url: 'strategy/gird/save',
      method: 'post',
      data
    })
  },

  /**
   * 更新网格策略数据
   * @returns
   */
  update (id, data = {}) {
    return request({
      url: 'strategy/gird/update/' + id,
      method: 'put',
      data
    })
  },

  /**
   * 读取网格策略
   * @returns
   */
  read (id) {
    return request({
      url: 'strategy/gird/read/' + id,
      method: 'get',
      data
    })
  },

  /**
   * 将网格策略删除，有软删除则移动到回收站
   * @returns
   */
  deletes (data) {
    return request({
      url: 'strategy/gird/delete',
      method: 'delete',
      data
    })
  },

  /**
   * 更改网格策略数据
   * @returns
   */
  changeStatus (data = {}) {
    return request({
      url: 'strategy/gird/changeStatus',
      method: 'put',
      data
    })
  },

  /**
   * 修改网格策略数值数据，自增自减
   * @returns
   */
  numberOperation (data = {}) {
    return request({
      url: 'strategy/gird/numberOperation',
      method: 'put',
      data
    })
  },


}