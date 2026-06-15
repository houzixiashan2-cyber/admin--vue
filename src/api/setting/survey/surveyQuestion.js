import { request } from '@/utils/request.js'

export default {
  getList(params = {}) {
    return request({
      url: 'surveyQuestion/index',
      method: 'get',
      params,
    })
  },

  save(data = {}) {
    return request({
      url: 'surveyQuestion/save',
      method: 'post',
      data,
    })
  },

  update(id, data = {}) {
    return request({
      url: `surveyQuestion/update/${id}`,
      method: 'put',
      data,
    })
  },

  deletes(data = {}) {
    return request({
      url: 'surveyQuestion/delete',
      method: 'delete',
      data,
    })
  },
}
