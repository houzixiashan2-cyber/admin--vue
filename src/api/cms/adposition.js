import { request } from '@/utils/request.js'

export default {
    /**
     * 获取广告位
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'cms/adPosition/index',
            method: 'get',
            params
        })
    },

    /**
     * 从回收站获取广告位
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'cms/adPosition/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },

    /**
     * 获取广告位选择
     * @returns
     */
    tree() {
        return request({
            url: 'cms/adPosition/tree',
            method: 'get'
        })
    },

    /**
     * 添加广告位
     * @returns
     */
    save(params = {}) {
        return request({
            url: 'cms/adPosition/save',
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
            url: 'cms/adPosition/delete',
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
            url: 'cms/adPosition/recovery',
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
            url: 'cms/adPosition/realDelete',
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
            url: 'cms/adPosition/update/' + id,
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
            url: 'cms/adPosition/numberOperation',
            method: 'put',
            data
        })
    },

    /**
     * 更改广告位状态
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'cms/adPosition/changeStatus',
            method: 'put',
            data
        })
    },
}
