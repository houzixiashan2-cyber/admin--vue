import { request } from '@/utils/request.js'

export default {

  get(k) {
    return request({
      url: 'appConfig/get/' + k,
      method: 'get'
    })
  },

  update(key, data) {
    return request({
      url: 'appConfig/update/' + key,
      method: 'put',
      data
    })
  },

  getAgent(params) {
    return request({
      url: 'appConfig/agent',
      method: 'get'.
        params
    })
  },

  setAgentIncomeRatio(id, data) {
    return request({
      url: 'appConfig/setAgentIncomeRatio/' + id,
      method: 'put',
      data
    })
  },
}