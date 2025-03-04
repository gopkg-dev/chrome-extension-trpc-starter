import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ComponentType, FC } from 'react';
import { Toaster } from '~components/ui/sonner';
import { trpc } from '~lib/trpc/client';

// 创建单例，避免重复初始化
const queryClient = new QueryClient();

/**
 * 高阶组件，为页面组件提供tRPC上下文
 * @param Component 要包装的组件
 * @param options 可选的tRPC配置选项
 */
export function withTRPC<P extends object>(Component: ComponentType<P>, client: ReturnType<typeof trpc.createClient>): FC<P> {
    return function WithTRPCComponent(props: P) {
        return (
            <trpc.Provider client={client} queryClient={queryClient}>
                <QueryClientProvider client={queryClient}>
                    <Toaster />
                    <Component {...props} />
                </QueryClientProvider>
            </trpc.Provider>
        );
    };
}