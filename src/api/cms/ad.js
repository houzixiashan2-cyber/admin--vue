import { request } from '@/utils/request.js'

export default {
    /**
     * 获取广告
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'cms/adc/index',
            method: 'get',
            params
        })
    },

    /**
     * 从回收站获取广告
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'cms/adc/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },

    /**
     * 添加广告
     * @returns
     */
    save(params = {}) {
        return request({
            url: 'cms/adc/save',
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
            url: 'cms/adc/delete',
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
            url: 'cms/adc/recovery',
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
            url: 'cms/adc/realDelete',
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
            url: 'cms/adc/update/' + id,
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
            url: 'cms/adc/numberOperation',
            method: 'put',
            data
        })
    },

    /**
     * 更改广告状态
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'cms/adc/changeStatus',
            method: 'put',
            data
        })
    },
}
