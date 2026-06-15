import { request } from '@/utils/request.js'

export default {
  getList(params = {}) {
    return request({
      url: 'riskAssessment/index',
      method: 'get',
      params,
    })
  },
}
