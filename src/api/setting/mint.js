import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/mint/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/mint/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/mint/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/mint/update/' + id,
            method: 'put',
            data: params
        })
    },
}
