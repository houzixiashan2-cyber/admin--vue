import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/deposit/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/deposit/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/deposit/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/deposit/update/' + id,
            method: 'put',
            data: params
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'setting/deposit/numberOperation',
            method: 'put',
            data
        })
    },

}
