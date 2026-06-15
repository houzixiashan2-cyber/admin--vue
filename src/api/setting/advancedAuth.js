import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/advancedAuth/index',
            method: 'get',
            params
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/advancedAuth/update/' + id,
            method: 'put',
            data: params
        })
    },
}
