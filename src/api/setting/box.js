import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/box/index',
            method: 'get',
            params
        })
    },

    getRecycleList(params = {}) {
        return request({
            url: 'setting/box/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/box/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/box/delete',
            method: 'delete',
            data
        })
    },

    recoverys(data) {
        return request({
            url: 'setting/box/recovery',
            method: 'put',
            data
        })
    },

    realDeletes(data) {
        return request({
            url: 'setting/box/realDelete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/box/update/' + id,
            method: 'put',
            data: params
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'setting/box/numberOperation',
            method: 'put',
            data
        })
    },
    getLog(params = {}) {
        return request({
            url: 'setting/box/log',
            method: 'get',
            params
        })
    },
    getSetting(params = {}) {
        return request({
            url: 'setting/box/setting',
            method: 'get',
            params
        })
    },
    getTotal() {
        return request({
            url: 'setting/box/total',
            method: 'get'
        })
    },

    updateUserRatio(id, params = {}) {
        return request({
            url: 'setting/box/updateUserRatio/' + id,
            method: 'put',
            data: params
        })
    },
}
