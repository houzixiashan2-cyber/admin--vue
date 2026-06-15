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

const prefixes = ['ieoorder', 'ieoOrder', 'setting/ieoorder', 'setting/ieoOrder']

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

    async changeStatus(data = {}) {
        return requestWithFallback(buildCandidates('changeStatus'), (url) => ({
            url,
            method: 'put',
            data,
        }))
    }
}
