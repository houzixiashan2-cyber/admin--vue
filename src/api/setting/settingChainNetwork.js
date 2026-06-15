import { request } from '@/utils/request.js'

/**
 * 公链配置 API JS
 */

export default {

    /**
     * 获取公链配置分页列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'setting/chainNetwork/index',
            method: 'get',
            params
        })
    },

    /**
     * 添加公链配置
     * @returns
     */
    save(data = {}) {
        return request({
            url: 'setting/chainNetwork/save',
            method: 'post',
            data
        })
    },

    /**
     * 更新公链配置数据
     * @returns
     */
    update(id, data = {}) {
        return request({
            url: 'setting/chainNetwork/update/' + id,
            method: 'put',
            data
        })
    },

    /**
     * 读取公链配置
     * @returns
     */
    read(id) {
        return request({
            url: 'setting/chainNetwork/read/' + id,
            method: 'get',
            data
        })
    },

    /**
     * 将公链配置删除，有软删除则移动到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'setting/chainNetwork/delete',
            method: 'delete',
            data
        })
    },

    /**
     * 更改公链配置数据
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'setting/chainNetwork/changeStatus',
            method: 'put',
            data
        })
    },
    changeRecharge(data = {}) {
        return request({
            url: 'setting/chainNetwork/changeRecharge',
            method: 'put',
            data
        })
    },
    syncToken() {
        return request({
            url: 'setting/chainNetwork/syncToken',
            method: 'post'
        })
    },

}