import { request } from '@/utils/request.js'

export default {
    /**
     * 列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'tradeTransaction/index',
            method: 'get',
            params
        })
    },

    /**
     * 删除
     * @returns
     */
    deletes(data) {
        return request({
            url: 'tradeTransaction/delete',
            method: 'delete',
            data
        })
    },

    /**
     * 更新数据
     * @returns
     */
    update(id, params = {}) {
        return request({
            url: 'tradeTransaction/update/' + id,
            method: 'put',
            data: params
        })
    },
}
