import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'setting/userTaskReward/index',
            method: 'get',
            params
        })
    },

    save(params = {}) {
        return request({
            url: 'setting/userTaskReward/save',
            method: 'post',
            data: params
        })
    },

    deletes(data) {
        return request({
            url: 'setting/userTaskReward/delete',
            method: 'delete',
            data
        })
    },

    update(id, params = {}) {
        return request({
            url: 'setting/userTaskReward/update/' + id,
            method: 'put',
            data: params
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'setting/userTaskReward/numberOperation',
            method: 'put',
            data
        })
    },
}
