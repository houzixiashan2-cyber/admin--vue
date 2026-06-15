import { request } from '@/utils/request.js'

export default {
    day(params = {}) {
        return request({
            url: 'setting/statistics/day',
            method: 'get',
            params
        })
    },

    save(data) {
        return request({
            url: 'setting/statistics/save',
            method: 'post',
            data
        })
    },
}
