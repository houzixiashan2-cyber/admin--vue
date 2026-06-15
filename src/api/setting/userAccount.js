import { request } from '@/utils/request.js'

/**
 * 用户列表 API JS
 */

export default {

    /**
     * 获取用户列表分页列表
     * @returns
     */
    getList (params = {}) {
        return request({
            url: 'setting/userAccount/index',
            method: 'get',
            params
        })
    },

    /**
     * 更新用户列表数据
     * @returns
     */
    update (id, data = {}) {
        return request({
            url: 'setting/userAccount/update/' + id,
            method: 'put',
            data
        })
    },

    /**
     * 读取用户列表
     * @returns
     */
    read (id) {
        return request({
            url: 'setting/userAccount/read/' + id,
            method: 'get',
            data
        })
    },

    /**
     * 将用户列表删除，有软删除则移动到回收站
     * @returns
     */
    deletes (data) {
        return request({
            url: 'setting/userAccount/delete',
            method: 'delete',
            data
        })
    },

    /**
     * 更改用户列表数据
     * @returns
     */
    changeStatus (data = {}) {
        return request({
            url: 'setting/userAccount/changeStatus',
            method: 'put',
            data
        })
    },


}