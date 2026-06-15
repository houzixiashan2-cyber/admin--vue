import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/useCredential/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/useCredential/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/useCredential/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/useCredential/update/' + id,
            method: 'put',
            data: params
        })
    },
}
