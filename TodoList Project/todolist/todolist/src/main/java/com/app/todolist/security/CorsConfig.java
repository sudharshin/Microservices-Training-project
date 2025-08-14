package com.app.todolist.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig {
    
    @Bean
      public WebMvcConfigurer webMvcConfigurer(){
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
            	
            	// Adds CORS mappings to allow requests from any origin with specified HTTP methods
                registry.addMapping("/**")
                        .allowedMethods("GET", "POST", "PUT", "DELETE")
                        .allowedOrigins("*"); // Notation for allowing FrontEnd access to Angular
                       // .allowedOriginPatterns("https://*.tasks.com","https://*.progress.com") 
                        //.allowCredentials(true);
            }
        };
    }
}
