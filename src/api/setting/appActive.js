import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/appActive/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/appActive/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/appActive/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/appActive/update/' + id,
            method: 'put',
            data: params
        })
    },
    numberOperation(data = {}) {
        return request({
            url: 'setting/appActive/numberOperation',
            method: 'put',
            data
        })
    },
}
