import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'financingBlock/index',
            method: 'get',
            params
        })
    },

    update(id, params = {}) {
        return request({
            url: 'financingBlock/update/' + id,
            method: 'put',
            data: params
        })
    },

    changeStatus(data = {}) {
        return request({
            url: 'financingBlock/changeStatus',
            method: 'put',
            data
        })
    },
}
