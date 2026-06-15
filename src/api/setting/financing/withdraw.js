import { request } from '@/utils/request.js'

export default {
    /**
     * 列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'withdraw/index',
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
            url: 'withdraw/delete',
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
            url: 'withdraw/update/' + id,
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
            url: 'withdraw/cmd',
            method: 'get',
        })
    },
}
