import { request } from '@/utils/request.js'

export default {
    /**
     * 获取理财产品
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'financingProductBuy/index',
            method: 'get',
            params
        })
    },

    /**
     * 更新数据
     * @returns
     */
    update(id, params = {}) {
        return request({
            url: 'financingProductBuy/update/' + id,
            method: 'put',
            data: params
        })
    },

    changeStatus(data = {}) {
        return request({
            url: 'financingProductBuy/changeStatus',
            method: 'put',
            data
        })
    },

}
