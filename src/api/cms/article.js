import { request } from '@/utils/request.js'

export default {
    /**
     * 获取文章
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'cms/article/index',
            method: 'get',
            params
        })
    },

    /**
     * 从回收站获取文章
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'cms/article/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },
    /**
     * 添加文章
     * @returns
     */
    save(params = {}) {
        return request({
            url: 'cms/article/save',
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
            url: 'cms/article/delete',
            method: 'delete',
            data
        })
    },

    /**
     * 恢复数据
     * @returns
     */
    recoverys(data) {
        return request({
            url: 'cms/article/recovery',
            method: 'put',
            data
        })
    },

    /**
     * 真实删除
     * @returns
     */
    realDeletes(data) {
        return request({
            url: 'cms/article/realDelete',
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
            url: 'cms/article/update/' + id,
            method: 'put',
            data: params
        })
    },

    /**
     * 数字运算操作
     * @returns
     */
    numberOperation(data = {}) {
        return request({
            url: 'cms/article/numberOperation',
            method: 'put',
            data
        })
    },

    /**
     * 更改文章状态
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'cms/article/changeStatus',
            method: 'put',
            data
        })
    },
}
