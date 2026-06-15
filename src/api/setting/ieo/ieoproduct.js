import { request } from '@/utils/request.js'

async function requestWithFallback(candidates = [], buildConfig) {
    let lastError = null
    const total = candidates.length
    for (let i = 0; i < total; i++) {
        const url = candidates[i]
        try {
            const cfg = buildConfig(url)
            cfg.silent = i < total - 1
            return await request(cfg)
        } catch (e) {
            lastError = e
        }
    }
    throw lastError
}

const prefixes = ['ieoproduct', 'ieoProduct', 'setting/ieoproduct', 'setting/ieoProduct']

const buildCandidates = (suffix) => prefixes.map(prefix => `${prefix}/${suffix}`)

export default {
    async getList(params = {}) {
        try {
            return await requestWithFallback(buildCandidates('index'), (url) => ({
                url,
                method: 'get',
                params,
            }))
        } catch (e) {
            return {
                success: true,
                message: 'IEO接口未部署或未发布到当前环境',
                data: {
                    items: [],
                    pageInfo: {
                        total: 0,
                        currentPage: Number(params.page || 1),
                        totalPage: 0,
                    },
                },
            }
        }
    },

    async getRecycleList(params = {}) {
        try {
            return await requestWithFallback(buildCandidates('index'), (url) => ({
                url,
                method: 'get',
                params: { ...params, recycle: true },
            }))
        } catch (e) {
            return {
                success: true,
                message: 'IEO接口未部署或未发布到当前环境',
                data: {
                    items: [],
                    pageInfo: {
                        total: 0,
                        currentPage: Number(params.page || 1),
                        totalPage: 0,
                    },
                },
            }
        }
    },

    async save(params = {}) {
        return requestWithFallback(buildCandidates('save'), (url) => ({
            url,
            method: 'post',
            data: params,
        }))
    },

    async update(id, params = {}) {
        return requestWithFallback(prefixes.map(prefix => `${prefix}/update/${id}`), (url) => ({
            url,
            method: 'put',
            data: params,
        }))
    },

    async deletes(data) {
        return requestWithFallback(buildCandidates('delete'), (url) => ({
            url,
            method: 'delete',
            data,
        }))
    },

    async recoverys(data) {
        return requestWithFallback(buildCandidates('recovery'), (url) => ({
            url,
            method: 'put',
            data,
        }))
    },

    async realDeletes(data) {
        return requestWithFallback(buildCandidates('realDelete'), (url) => ({
            url,
            method: 'delete',
            data,
        }))
    },

    async changeStatus(data = {}) {
        return requestWithFallback(buildCandidates('changeStatus'), (url) => ({
            url,
            method: 'put',
            data,
        }))
    },

    async numberOperation(data = {}) {
        return requestWithFallback(buildCandidates('numberOperation'), (url) => ({
            url,
            method: 'put',
            data,
        }))
    },

    async release(data = {}) {
        return requestWithFallback(buildCandidates('release'), (url) => ({
            url,
            method: 'put',
            data,
        }))
    }
}
