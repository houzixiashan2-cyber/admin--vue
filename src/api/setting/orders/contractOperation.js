import { request } from '@/utils/request.js'

export default {
    /**
     * 列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'contractOperation/index',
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
            url: 'contractOperation/delete',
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
            url: 'contractOperation/update/' + id,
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
            url: 'contractOperation/cmd',
            method: 'get',
        })
    },
}
