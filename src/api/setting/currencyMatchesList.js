import { request } from '@/utils/request.js'

export default {

    getList(params = {}) {
        return request({
            url: 'setting/currencyMatchesList/index',
            method: 'get',
            params
        })
    },

    cmEditList(id, data = {}) {
        return request({
            url: 'setting/currencyMatchesList/editList/' + id,
            method: 'PUT',
            data
        })
    },

    save(data = {}) {
        return request({
            url: 'setting/currencyMatchesList/save',
            method: 'post',
            data
        })
    },

    saveDictData(data = {}) {
        return request({
            url: "setting/currencyMatchesList/saveList",
            method: "post",
            data
        })
    },

    update(id, data = {}) {
        return request({
            url: 'setting/currencyMatchesList/update/' + id,
            method: 'put',
            data
        })
    },

    read(id) {
        return request({
            url: 'setting/currencyMatchesList/read/' + id,
            method: 'get',
            data
        })
    },

    deletes(data) {
        return request({
            url: 'setting/currencyMatchesList/delete',
            method: 'delete',
            data
        })
    },

    changeStatus(data = {}) {
        return request({
            url: 'setting/currencyMatchesList/changeStatus',
            method: 'put',
            data
        })
    },

    numberOperation(data = {}) {
        return request({
            url: 'setting/currencyMatchesList/numberOperation',
            method: 'put',
            data
        })
    },

}