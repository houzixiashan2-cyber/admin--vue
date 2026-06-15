import { request } from '@/utils/request.js'

export default {
  getList(params = {}) {
    return request({
      url: 'surveyForm/index',
      method: 'get',
      params,
    })
  },
}
