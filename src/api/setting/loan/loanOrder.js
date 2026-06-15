import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'loanOrder/index',
            method: 'get',
            params
        })
    },
    changeStatus(data = {}) {
        return request({
            url: 'loanOrder/changeStatus',
            method: 'put',
            data
        })
    }
}
