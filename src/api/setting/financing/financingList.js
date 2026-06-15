import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'financingList/index',
            method: 'get',
            params
        })
    },

    getRecycleList(params = {}) {
        return request({
            url: 'financingList/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },

    save(params = {}) {
        return request({
            url: 'financingList/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'financingList/delete',
            method: 'delete',
            data
        })
    },

    recoverys(data) {
        return request({
            url: 'financingList/recovery',
            method: 'put',
            data
        })
    },

    realDeletes(data) {
        return request({
            url: 'financingList/realDelete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'financingList/update/' + id,
            method: 'put',
            data: params
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'financingList/numberOperation',
            method: 'put',
            data
        })
    },

    changeStatus(data = {}) {
        return request({
            url: 'financingList/changeStatus',
            method: 'put',
            data
        })
    },
}
