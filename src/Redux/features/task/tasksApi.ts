import { baseApi } from "../../api/baseApi";

const TasksApi = baseApi.injectEndpoints({
    endpoints: (builder: any) => ({


        //add Task
        addTask: builder.mutation({
            query: (data: any) => ({
                url: '/tasks/create-Task',
                method: 'POST',
                body: data
            }),
            invalidatesTags: ['Tasks']
        }),
        updateTaskStatus: builder.mutation({
            query: ({ id, status }: { id: string, status: string }) => ({
                url: `/tasks/${id}`,
                method: 'PUT',
                body: { status }
            }),
            invalidatesTags: ['Tasks']
        }),
        updateTask: builder.mutation({
            query: (task: { id: string, title: string, description: string, category: string, status: string, endDate: string }) => ({
                url: `/tasks/${task.id}`,
                method: 'PUT',
                body: {
                    title: task.title,
                    description: task.description,
                    category: task.category,
                    status: task.status,
                    endDate: task.endDate
                }
            }),
            invalidatesTags: ['Tasks']
        }),


        getTaskById: builder.query({
            query: (id: string) => {
                return {
                    url: `/tasks/${id}`,
                    method: 'GET',
                };
            },
            providesTags: ['Tasks'],
            transformResponse: (response: any) => {
                return response?.data;
            }
        }),

        //delete Task
        deleteTask: builder.mutation({
            query: (id: string) => ({
                url: `/tasks/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Tasks']
        }),
        getTaskByUserId: builder.query({
            query: (id: string) => {
                let url = '/tasks';
                url += `?userId=${id}`;
                return {
                    url,
                    method: 'GET',
                };
            },
            providesTags: ['Tasks'],
            transformResponse: (response: any) => {
                return response?.data?.result;
            }
        }),


    }),
})

export const { useAddTaskMutation, useGetTaskByIdQuery, useGetTaskByUserIdQuery, useDeleteTaskMutation, useUpdateTaskStatusMutation, useUpdateTaskMutation } = TasksApi;
