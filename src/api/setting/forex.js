import {request} from "@/utils/request";

export default {
    list(params){
        return request({
            url:"setting/forex/list",
            method:"get",
            params
        });
    },

    add(data){
        return request({
            url:"setting/forex/add",
            method:"post",
            data:data
        });
    },

    edit(id,data){
        console.log(data);
        return request({
            url:"setting/forex/edit",
            method:"post",
            data:data
        });
    },

    del(id){
        return request({
            url:"setting/forex/del",
            method:"post",
            data:{
                id:id
            }
        });
    }
}