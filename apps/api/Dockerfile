FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY apps/api/Lastik.Api/Lastik.Api.csproj ./Lastik.Api/
WORKDIR /src/Lastik.Api
RUN dotnet restore

WORKDIR /src
COPY apps/api/Lastik.Api/ ./Lastik.Api/
WORKDIR /src/Lastik.Api
RUN dotnet publish -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .

ENV ASPNETCORE_URLS=http://+:5180
ENV ASPNETCORE_ENVIRONMENT=Development
EXPOSE 5180

ENTRYPOINT ["dotnet", "Lastik.Api.dll"]
