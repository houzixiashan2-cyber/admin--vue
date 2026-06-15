import { request } from '@/utils/request.js'

/**
 * 交易对配置 API JS
 */

export default {

    /**
     * 获取交易对配置分页列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'setting/currencyMatches/index',
            method: 'get',
            params
        })
    },

    getCmList(params = {}) {
        return request({
            url: 'setting/currencyMatches/currencyMatchesList',
            method: 'POST',
            params
        })
    },

    cmSaveList(data = {}) {
        return request({
            url: 'setting/currencyMatches/saveList',
            method: 'POST',
            data
        })
    },

    cmEditList(id, data = {}) {
        return request({
            url: 'setting/currencyMatches/editList/' + id,
            method: 'PUT',
            data
        })
    },

    /**
     * 添加交易对配置
     * @returns
     */
    save(data = {}) {
        return request({
            url: 'setting/currencyMatches/save',
            method: 'post',
            data
        })
    },

    saveDictData(data = {}) {
        return request({
            url: "setting/currencyMatches/saveList",
            method: "post",
            data
        })
    },

    /**
     * 更新交易对配置数据
     * @returns
     */
    update(id, data = {}) {
        return request({
            url: 'setting/currencyMatches/update/' + id,
            method: 'put',
            data
        })
    },

    /**
     * 读取交易对配置
     * @returns
     */
    read(id) {
        return request({
            url: 'setting/currencyMatches/read/' + id,
            method: 'get',
            data
        })
    },

    /**
     * 将交易对配置删除，有软删除则移动到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'setting/currencyMatches/delete',
            method: 'delete',
            data
        })
    },

    /**
     * 更改交易对配置数据
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'setting/currencyMatches/changeStatus',
            method: 'put',
            data
        })
    },

    /**
     * 修改交易对配置数值数据，自增自减
     * @returns
     */
    numberOperation(data = {}) {
        return request({
            url: 'setting/currencyMatches/numberOperation',
            method: 'put',
            data
        })
    },

    /*
     * 获取支持当前交易对的币种
     */
    currencyMatches(where) {
        return request({
            url: "setting/currencyMatches/currencyMatches",
            method: "post",
            data: where
        });
    },
    addFuturesDep(data){
        return request({
            url:"setting/currencyMatches/addFuturesDep",
            method:"post",
            data:data
        })
    },
    futuresDepList(where){
        return request({
            url:"setting/currencyMatches/futuresDepList",
            method:"post",
            data:where
        })
    },
    futuresDepEdit(data){
        console.log(data);
        return request({
            url:"setting/currencyMatches/futuresDepEdit",
            method:"post",
            data:data
        });
    },
    futuresDepDelete(where){
        return request({
            url:"setting/currencyMatches/futuresDepDelete",
            method:"post",
            data:where
        });
    },
    deleteMatches(data){
        return request({
            url:"setting/currencyMatches/currencyDel",
            method:"post",
            data:data
        })
    }
}