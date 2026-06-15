import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/merchant/index',
            method: 'get',
            params
        })
    },

    getRecycleList(params = {}) {
        return request({
            url: 'setting/merchant/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/merchant/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/merchant/delete',
            method: 'delete',
            data
        })
    },

    recoverys(data) {
        return request({
            url: 'setting/merchant/recovery',
            method: 'put',
            data
        })
    },

    realDeletes(data) {
        return request({
            url: 'setting/merchant/realDelete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/merchant/update/' + id,
            method: 'put',
            data: params
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'setting/merchant/numberOperation',
            method: 'put',
            data
        })
    },
}
