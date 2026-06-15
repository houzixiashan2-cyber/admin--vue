import { request } from '@/utils/request.js'

export default {
  getList(params = {}) {
    return request({
      url: 'setting/bankCard/index',
      method: 'get',
      params,
    })
  },

  save(data = {}) {
    return request({
      url: 'setting/bankCard/save',
      method: 'post',
      data,
    })
  },

  update(id, data = {}) {
    return request({
      url: `setting/bankCard/update/${id}`,
      method: 'put',
      data,
    })
  },

  deletes(data = {}) {
    return request({
      url: 'setting/bankCard/delete',
      method: 'delete',
      data,
    })
  },
}
