import { request } from '@/utils/request.js'

/**
 * 币种管理 API JS
 */

export default {

    /**
     * 获取币种管理分页列表
     * @returns
     */
    getList (params = {}) {
        return request({
            url: 'setting/currency/index',
            method: 'get',
            params
        })
    },

    /**
     * 添加币种管理
     * @returns
     */
    save (data = {}) {
        return request({
            url: 'setting/currency/save',
            method: 'post',
            data
        })
    },

    /**
     * 更新币种管理数据
     * @returns
     */
    update (id, data = {}) {
        return request({
            url: 'setting/currency/update/' + id,
            method: 'put',
            data
        })
    },

    /**
     * 读取币种管理
     * @returns
     */
    read (id) {
        return request({
            url: 'setting/currency/read/' + id,
            method: 'get',
            data
        })
    },

    /**
     * 将币种管理删除，有软删除则移动到回收站
     * @returns
     */
    deletes (data) {
        return request({
            url: 'setting/currency/delete',
            method: 'delete',
            data
        })
    },

    /**
     * 更改币种管理数据
     * @returns
     */
    changeStatus (data = {}) {
        return request({
            url: 'setting/currency/changeStatus',
            method: 'put',
            data
        })
    },

    /**
     * 修改币种管理数值数据，自增自减
     * @returns
     */
    numberOperation (data = {}) {
        return request({
            url: 'setting/currency/numberOperation',
            method: 'put',
            data
        })
    },

    saveCurrencyInfo(data = {}){
        return request({
           url:"setting/currency/saveCurrencyInfo",
           method:"post",
           data
        });
    },

    allCurrency(){
        return request({
            url:"setting/currency/currencyList",
            method:"get"
        });
    },

    syncKline(){
        return request({
           url:"setting/currency/syncKline",
           method:"get"
        });
    },

    getNetList(currencyId){
        return request({
            url: `setting/currency/netList/${currencyId}`,
            method: 'get'
        })
    },

    saveNetList(data = {}){
        return request({
            url: 'setting/currency/saveNetList',
            method: 'post',
            data
        })
    }

}