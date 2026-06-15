import { request } from '@/utils/request.js'

export default {
    /**
     * 列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'trade/index',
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
            url: 'trade/delete',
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
            url: 'trade/update/' + id,
            method: 'put',
            data: params
        })
    },

    /**
     * 更新数据
     * @returns
     */
    cmd() {
        return request({
            url: 'trade/cmd',
            method: 'get',
        })
    },
}
