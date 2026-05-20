package com.todo.config;

import com.todo.entity.Task;
import com.todo.repository.TaskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(TaskRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Task("完成项目文档", "编写项目需求和设计文档"));
                repository.save(new Task("准备演示文稿", "准备下周汇报的 PPT"));
                repository.save(new Task("代码评审", "Review Team A 的 PR"));
                System.out.println(">>> Mock data initialized: 3 tasks created");
            }
        };
    }
}
