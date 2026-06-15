import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/unionlotto/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/unionlotto/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/unionlotto/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/unionlotto/update/' + id,
            method: 'put',
            data: params
        })
    },
}
