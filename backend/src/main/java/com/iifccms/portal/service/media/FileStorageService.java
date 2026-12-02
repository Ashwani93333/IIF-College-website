package com.iifccms.portal.service.media;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;
import java.util.UUID;

@Service
public class FileStorageService {

    private final Path rootUploadPath;

    public FileStorageService(@Value("${app.upload.dir:uploads}") String uploadDir) {
        this.rootUploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(this.rootUploadPath);
        } catch (IOException ex) {
            throw new RuntimeException("Could not initialize upload storage directory", ex);
        }
    }

    public Map<String, Object> storeFile(MultipartFile file, String folder) {
        String safeFolder = (folder == null || folder.isBlank())
                ? "general"
                : folder.replaceAll("[^a-zA-Z0-9_-]", "");

        String originalName = StringUtils.cleanPath(
                file.getOriginalFilename() != null ? file.getOriginalFilename() : "file"
        );
        String extension = "";
        int dotIndex = originalName.lastIndexOf('.');
        if (dotIndex > 0) {
            extension = originalName.substring(dotIndex);
        }

        String storedFileName = UUID.randomUUID() + extension;

        try {
            Path targetDir = this.rootUploadPath.resolve(safeFolder).normalize();
            Files.createDirectories(targetDir);

            Path targetLocation = targetDir.resolve(storedFileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            String fileUrl = "/api/v1/public/files/" + safeFolder + "/" + storedFileName;

            return Map.of(
                    "fileName", storedFileName,
                    "originalName", originalName,
                    "folder", safeFolder,
                    "fileUrl", fileUrl,
                    "size", file.getSize(),
                    "contentType", file.getContentType() != null ? file.getContentType() : "application/octet-stream"
            );
        } catch (IOException ex) {
            throw new RuntimeException("Failed to store file " + originalName, ex);
        }
    }

    public Resource loadFileAsResource(String folder, String fileName) {
        try {
            String safeFolder = folder.replaceAll("[^a-zA-Z0-9_-]", "");
            Path filePath = this.rootUploadPath.resolve(safeFolder).resolve(fileName).normalize();
            Resource resource = new UrlResource(filePath.toUri());
            if (resource.exists() && resource.isReadable()) {
                return resource;
            } else {
                throw new RuntimeException("File not found: " + safeFolder + "/" + fileName);
            }
        } catch (MalformedURLException ex) {
            throw new RuntimeException("Invalid file path: " + folder + "/" + fileName, ex);
        }
    }
}
