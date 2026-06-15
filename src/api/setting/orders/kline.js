import { request } from '@/utils/request.js'

export default {

  getList(params = {}) {
    return request({
      url: 'ordersKline/index',
      method: 'get',
      params
    })
  },

  save(data = {}) {
    return request({
      url: 'ordersKline/save',
      method: 'post',
      data
    })
  },

  deletes(data) {
    return request({
      url: 'ordersKline/delete',
      method: 'delete',
      data
    })
  },

  update(id, params = {}) {
    return request({
      url: 'ordersKline/update/' + id,
      method: 'put',
      data: params
    })
  },
  getPreviewPrice(params = {}) {
    return request({
      url: 'ordersKline/getPreviewPrice',
      method: 'get',
      params,
      timeout: 60000,
      silent: true
    })
  },
  savePreviewPrice(data = {}) {
    return request({
      url: 'ordersKline/savePreviewPrice',
      method: 'post',
      data,
      timeout: 60000,
      silent: true
    })
  },

  clearkline(params = {}) {
    return request({
      url: 'ordersKline/clearkline',
      method: 'get',
      params
    })
  },

  getStopPrice(params = {}) {
    return request({
      url: 'ordersKline/getStopPrice',
      method: 'get',
      params,
      silent: true
    })
  },
}