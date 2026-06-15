import { request } from '@/utils/request.js'

export default {

    info(params) {
        return request({
            url: 'setting/userDetail/info',
            method: 'get',
            params
        })
    },

    getBalanceList(params = {}) {
        return request({
            url: 'setting/userDetail/balance',
            method: 'get',
            params
        })
    },

    getRechargeList(params = {}) {
        return request({
            url: 'setting/userDetail/recharge',
            method: 'get',
            params
        })
    },

    getWithdrawList(params = {}) {
        return request({
            url: 'setting/userDetail/withdraw',
            method: 'get',
            params
        })
    },

    getTradeList(params = {}) {
        return request({
            url: 'setting/userDetail/trade',
            method: 'get',
            params
        })
    },
    setStatus(data = {}) {
        return request({
            url: 'setting/userDetail/setStatus',
            method: 'post',
            data
        })
    },
    setCredentialStatus(data = {}) {
        return request({
            url: 'setting/userDetail/setCredentialStatus',
            method: 'post',
            data
        })
    },

    currency() {
        return request({
            url: 'setting/userDetail/currency',
            method: 'get',
        })
    },

    balanceAccount(params = {}) {
        return request({
            url: 'setting/userDetail/balanceAccount',
            method: 'get',
            params
        })
    },

    changeBalance(data = {}) {
        return request({
            url: 'setting/userDetail/changeBalance',
            method: 'post',
            data
        })
    },

}