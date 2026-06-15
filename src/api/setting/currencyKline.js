import { request } from '@/utils/request.js'

export default {

  getList(params = {}) {
    return request({
      url: 'setting/kline/index',
      method: 'get',
      params
    })
  },

  save(data = {}) {
    return request({
      url: 'setting/kline/save',
      method: 'post',
      data
    })
  },

  deletes(data) {
    return request({
      url: 'setting/kline/delete',
      method: 'delete',
      data
    })
  },

  update(id, params = {}) {
    return request({
      url: 'setting/kline/update/' + id,
      method: 'put',
      data: params
    })
  },
  getPreviewPrice(params = {}) {
    return request({
      url: 'setting/kline/getPreviewPrice',
      method: 'get',
      params
    })
  },
  savePreviewPrice(data = {}) {
    return request({
      url: 'setting/kline/savePreviewPrice',
      method: 'post',
      data
    })
  },

  clearkline(params = {}) {
    return request({
      url: 'setting/kline/clearkline',
      method: 'get',
      params
    })
  },
}