import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'loanProduct/index',
            method: 'get',
            params
        })
    },
    getRecycleList(params = {}) {
        return request({
            url: 'loanProduct/index',
            method: 'get',
            params: {
                ...params,
                recycle: true
            }
        })
    },
    save(params = {}) {
        return request({
            url: 'loanProduct/save',
            method: 'post',
            data: params
        })
    },
    update(id, params = {}) {
        return request({
            url: 'loanProduct/update/' + id,
            method: 'put',
            data: params
        })
    },
    deletes(data) {
        return request({
            url: 'loanProduct/delete',
            method: 'delete',
            data
        })
    },
    recoverys(data) {
        return request({
            url: 'loanProduct/recovery',
            method: 'put',
            data
        })
    },
    realDeletes(data) {
        return request({
            url: 'loanProduct/realDelete',
            method: 'delete',
            data
        })
    },
    numberOperation(data = {}) {
        return request({
            url: 'loanProduct/numberOperation',
            method: 'put',
            data
        })
    },
    changeStatus(data = {}) {
        return request({
            url: 'loanProduct/changeStatus',
            method: 'put',
            data
        })
    }
}
