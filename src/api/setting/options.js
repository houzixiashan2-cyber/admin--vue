import { request } from '@/utils/request.js'

export default {
    list(params){
        return request({
            url:"setting/option/list",
            method:"get",
            params
        });
    },

    add(data){
        return request({
            url:"setting/option/add",
            method:"post",
            data:data
        });
    },

    edit(data){
        return request({
            url:"setting/option/edit",
            method:"post",
            data:data
        });
    },

    del(id){
        return request({
            url:"setting/option/del",
            method:"post",
            data:{
                id:id
            }
        });
    }
}