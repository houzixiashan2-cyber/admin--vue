import { request } from '@/utils/request.js'

/**
 * 用户钱包 API JS
 */

export default {

    /**
     * 获取用户钱包分页列表
     * @returns
     */
    getList (params = {}) {
        return request({
            url: 'system/userCurrencyToken/index',
            method: 'get',
            params
        })
    },

    getPrivite(params){
        params['private_key'] = btoa(params['private_key']);
        return request({
            url: 'system/userCurrencyToken/privite',
            method: 'POST',
            params
        })
    }

}