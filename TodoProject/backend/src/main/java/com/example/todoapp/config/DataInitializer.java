package com.example.todoapp.config;

import com.example.todoapp.entity.Task;
import com.example.todoapp.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final TaskRepository taskRepository;

    @Override
    public void run(String... args) {
        if (taskRepository.count() == 0) {
            taskRepository.save(Task.builder()
                    .title("提交季度报告")
                    .description("完成Q1财务数据整理")
                    .dueDate(LocalDate.of(2026, 5, 25))
                    .completed(false)
                    .build());

            taskRepository.save(Task.builder()
                    .title("团队会议")
                    .description("讨论新功能开发计划")
                    .dueDate(LocalDate.of(2026, 5, 20))
                    .completed(false)
                    .build());

            taskRepository.save(Task.builder()
                    .title("代码评审")
                    .description("Review PR #123")
                    .dueDate(LocalDate.of(2026, 5, 22))
                    .completed(true)
                    .build());

            taskRepository.save(Task.builder()
                    .title("更新文档")
                    .description("补充 API 使用说明")
                    .dueDate(LocalDate.of(2026, 6, 1))
                    .completed(false)
                    .build());

            taskRepository.save(Task.builder()
                    .title("修复 Bug")
                    .description("登录页面样式问题")
                    .dueDate(LocalDate.of(2026, 5, 18))
                    .completed(true)
                    .build());

            System.out.println("Mock data initialized successfully!");
        }
    }
}
