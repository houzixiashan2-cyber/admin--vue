import { request } from '@/utils/request.js'

export default {
    getList(params = {}) {
        return request({
            url: 'merchantOrder/index',
            method: 'get',
            params
        })
    },

    deletes(data) {
        return request({
            url: 'merchantOrder/delete',
            method: 'delete',
            data
        })
    },
    update(id, params = {}) {
        return request({
            url: 'merchantOrder/update/' + id,
            method: 'put',
            data: params
        })
    },
    setStatus(data) {
        return request({
            url: 'merchantOrder/setStatus',
            method: 'post',
            data
        })
    },

    matchMerchant(data) {
        return request({
            url: 'merchantOrder/matchMerchant',
            method: 'post',
            data
        })
    },

    uploadVoucher(data) {
        return request({
            url: 'merchantOrder/uploadVoucher',
            method: 'post',
            data
        })
    },

    uploadVoucherFile(id, file) {
        const formData = new FormData()
        formData.append('id', id)
        formData.append('file', file)
        return request({
            url: 'merchantOrder/uploadVoucherFile',
            method: 'post',
            data: formData,
            headers: { 'Content-Type': 'multipart/form-data' },
            timeout: 30000,
        })
    },
}
