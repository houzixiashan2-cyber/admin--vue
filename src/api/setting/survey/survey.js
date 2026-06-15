import { request } from '@/utils/request.js'

export default {
  getList(params = {}) {
    return request({
      url: 'survey/index',
      method: 'get',
      params,
    })
  },

  save(data = {}) {
    return request({
      url: 'survey/save',
      method: 'post',
      data,
    })
  },

  update(id, data = {}) {
    return request({
      url: `survey/update/${id}`,
      method: 'put',
      data,
    })
  },

  deletes(data = {}) {
    return request({
      url: 'survey/delete',
      method: 'delete',
      data,
    })
  },
}
