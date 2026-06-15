import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/userTask/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/userTask/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/userTask/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/userTask/update/' + id,
            method: 'put',
            data: params
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'setting/userTask/numberOperation',
            method: 'put',
            data
        })
    },
}
