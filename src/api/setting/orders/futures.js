import { request } from '@/utils/request.js'

export default {
    /**
     * 列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'backend/futures/list',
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
            url: 'backend/futures/delete',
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
            url: 'backend/futures/update',
            method: 'post',
            data:params
        })
    },

    /**
     * 更新数据
     * @returns
     */
    cmd() {
        return request({
            url: 'contract/cmd',
            method: 'get',
        })
    },
}
