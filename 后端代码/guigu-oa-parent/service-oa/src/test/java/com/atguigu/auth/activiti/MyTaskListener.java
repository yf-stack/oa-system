package com.atguigu.auth.activiti;

import org.activiti.engine.delegate.DelegateTask;
import org.activiti.engine.delegate.TaskListener;
import org.jetbrains.annotations.NotNull;

public class MyTaskListener implements TaskListener {
    @Override
    public void notify(@NotNull DelegateTask task) {
        if(task.getName().equals("经理审批")) {
            //分配任务
            task.setAssignee("jack");
        } else if(task.getName().equals("人事审批")) {
            task.setAssignee("tom");
        }
    }
}
