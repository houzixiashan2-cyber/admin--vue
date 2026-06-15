import { request } from '@/utils/request.js'

const indexUrl = 'walletaddress/index'
const changeStatusUrl = 'walletaddress/changeStatus'

export default {
    getList(params = {}) {
        return request({
            url: indexUrl,
            method: 'get',
            params,
        })
    },

    changeStatus(data = {}) {
        return request({
            url: changeStatusUrl,
            method: 'put',
            data,
        })
    },
}
