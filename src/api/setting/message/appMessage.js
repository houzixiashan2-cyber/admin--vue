import { request } from '@/utils/request.js'

export default {
    /**
     * 获取列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'appMessage/index',
            method: 'get',
            params
        })
    },

    /**
     * 添加
     * @returns
     */
    save(params = {}) {
        return request({
            url: 'appMessage/save',
            method: 'post',
            data: params
        })
    },

    /**
     * 移到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'appMessage/delete',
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
            url: 'appMessage/update/' + id,
            method: 'put',
            data: params
        })
    },
}
