import { request } from '@/utils/request.js'

function normalizePayload(params = {}) {
    const payload = { ...params }
    if (payload.category_id !== undefined) {
        payload.category_id = Number(payload.category_id)
    }
    return payload
}

export default {
    /**
     * 获取理财产品
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'financingProduct/index',
            method: 'get',
            params
        })
    },

    /**
     * 从回收站获取理财产品
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'financingProduct/index',
            method: 'get',
            params: {
                recycle: true
            }
        })
    },
    /**
     * 添加理财产品
     * @returns
     */
    save(params = {}) {
        const data = normalizePayload(params)
        return request({
            url: 'financingProduct/save',
            method: 'post',
            data
        })
    },

    /**
     * 移到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'financingProduct/delete',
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
            url: 'financingProduct/recovery',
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
            url: 'financingProduct/realDelete',
            method: 'delete',
            data
        })
    },

    /**
     * 更新数据
     * @returns
     */
    update(id, params = {}) {
        const data = normalizePayload(params)
        return request({
            url: 'financingProduct/update/' + id,
            method: 'put',
            data
        })
    },

    /**
     * 数字运算操作
     * @returns
     */
    numberOperation(data = {}) {
        return request({
            url: 'financingProduct/numberOperation',
            method: 'put',
            data
        })
    },

}
