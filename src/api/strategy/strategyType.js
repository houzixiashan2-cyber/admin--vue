import { request } from '@/utils/request.js'

/**
 * 策略类型 API JS
 */

export default {

  /**
   * 获取策略类型分页列表
   * @returns
   */
  getList (params = {}) {
    return request({
      url: 'strategy/type/index',
      method: 'get',
      params
    })
  },

  /**
   * 添加策略类型
   * @returns
   */
  save (data = {}) {
    return request({
      url: 'strategy/type/save',
      method: 'post',
      data
    })
  },

  /**
   * 更新策略类型数据
   * @returns
   */
  update (id, data = {}) {
    return request({
      url: 'strategy/type/update/' + id,
      method: 'put',
      data
    })
  },

  /**
   * 读取策略类型
   * @returns
   */
  read (id) {
    return request({
      url: 'strategy/type/read/' + id,
      method: 'get',
      data
    })
  },

  /**
   * 将策略类型删除，有软删除则移动到回收站
   * @returns
   */
  deletes (data) {
    return request({
      url: 'strategy/type/delete',
      method: 'delete',
      data
    })
  },

  /**
   * 更改策略类型数据
   * @returns
   */
  changeStatus (data = {}) {
    return request({
      url: 'strategy/type/changeStatus',
      method: 'put',
      data
    })
  },

  /**
   * 修改策略类型数值数据，自增自减
   * @returns
   */
  numberOperation (data = {}) {
    return request({
      url: 'strategy/type/numberOperation',
      method: 'put',
      data
    })
  },


}