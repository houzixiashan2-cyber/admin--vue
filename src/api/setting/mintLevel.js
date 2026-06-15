import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/mintLevel/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/mintLevel/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/mintLevel/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/mintLevel/update/' + id,
            method: 'put',
            data: params
        })
    },
}
